import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import actionType from '../actions/actionTypes'
import { isUploadableImage } from '../utils/imageValidation'
import reducer from './photo'

const PNG = 'data:image/png;base64,iVBORw0KGgoAAAA'
const stored = { id: '1', title: 'a', location: 'Dhaka', date: '2020-01-01', photo: PNG }
const init = () => reducer(undefined, { type: actionType.INIT }).catalog
const add = state => reducer(state, {
  type: actionType.ADD_PHOTO_SUCCESS,
  payload: { title: 't', location: 'Dhaka', date: new Date(2020, 0, 2), photo: PNG }
})

beforeEach(() => localStorage.clear())
afterEach(() => vi.restoreAllMocks())

describe('loading stored photos', () => {
  it('returns valid photos', () => {
    localStorage.setItem('mpc-images', JSON.stringify([stored]))
    expect(init()).toEqual([stored])
  })

  it.each(['{broken', 'null', '{}', '"text"'])('survives corrupt storage: %s', value => {
    localStorage.setItem('mpc-images', value)
    expect(init()).toEqual([])
  })

  it('drops malformed, remote and script-capable entries', () => {
    const bad = ['https://example.com/track.png', 'javascript:alert(1)', 'data:image/svg+xml;base64,AAAA', 'data:text/html;base64,AAAA']
      .map(photo => ({ ...stored, photo }))
    localStorage.setItem('mpc-images', JSON.stringify([null, 1, { ...stored, title: {} }, ...bad, stored]))
    expect(init()).toEqual([stored])
  })
})

describe('changing photos', () => {
  it('adds and deletes, and persists both', () => {
    const added = add({ catalog: [stored] })
    expect(added.catalog).toHaveLength(2)
    expect(added.catalog[1]).toMatchObject({ title: 't', date: '2020-01-02' })
    expect(init()).toEqual(added.catalog)

    const deleted = reducer(added, { type: actionType.DELETE_PHOTO_SUCCESS, payload: { photoIds: ['1'] } })
    expect(deleted.catalog).toEqual([added.catalog[1]])
    expect(init()).toEqual(deleted.catalog)
  })

  it('leaves state unchanged when storage is full', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('QuotaExceededError') })
    const state = { catalog: [stored] }
    expect(() => add(state)).toThrow('QuotaExceededError')
    expect(state.catalog).toEqual([stored])
  })
})

describe('isUploadableImage', () => {
  it.each([PNG, 'data:image/jpeg;base64,/9j/4AAQ'])('accepts %s', url => {
    expect(isUploadableImage(url)).toBe(true)
  })

  it.each(['data:image/png;base64,PGh0bWw+', 'data:image/svg+xml;base64,PHN2Zz4=', null])('rejects %s', url => {
    expect(isUploadableImage(url)).toBe(false)
  })
})
