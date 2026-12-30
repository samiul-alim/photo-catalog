import actionType from "../actions/actionTypes"
import { format } from 'date-fns'
import { v4 as UUIDV4 } from 'uuid'
import { loadCatalog, saveCatalog } from '../utils/photoStorage'

const initialState = {
  catalog: [],
  loading: false,
  error: null
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actionType.INIT:
      return {
        ...state, catalog: loadCatalog()
      }
    case actionType.ADD_PHOTO_REQUEST:
      return {
        ...state, loading: true
      }
    case actionType.ADD_PHOTO_SUCCESS:
      const extendedCatalog = [...state.catalog, {
        ...action.payload,
        id: UUIDV4(),
        isSelected: false,
        date: format(action.payload.date, 'yyyy-MM-dd')
      }];
      saveCatalog(extendedCatalog);
      return {
        ...state, catalog: extendedCatalog, loading: false
      }
    case actionType.ADD_PHOTO_FAILED:
      return {
        ...state, loading: false
      }
    case actionType.DELETE_PHOTO_REQUEST:
      return {
        ...state, loading: true
      }
    case actionType.DELETE_PHOTO_SUCCESS:
      const phtoIds = action.payload.photoIds;
      const remainingCatalog = state.catalog.filter(item => !phtoIds.includes(item.id));
      saveCatalog(remainingCatalog);
      return {
        ...state, catalog: remainingCatalog, loading: false
      }
    case actionType.DELETE_PHOTO_FAILED:
      return {
        ...state, loading: false
      }
    default:
      return state
  }
}