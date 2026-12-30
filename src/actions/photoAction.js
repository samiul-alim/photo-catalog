import actionType from "./actionTypes"
import { toast } from 'react-toastify';

const INFO_TOAST = {
  position: "top-right",
  autoClose: 2000,
  hideProgressBar: true,
  closeOnClick: true,
  pauseOnHover: false,
  draggable: false
};

export const appInit = () => ({ type: actionType.INIT });

// Returns whether the photo was saved, so the caller knows if it can leave the form.
export const addPhotoToCatalog = (payload) => {
  return dispatch => {
    try {
      dispatch({ type: actionType.ADD_PHOTO_SUCCESS, payload });
    } catch (error) {
      // localStorage rejects the write when the browser quota is exceeded
      dispatch({ type: actionType.ADD_PHOTO_FAILED });
      toast.error('Photo could not be saved, browser storage may be full', {
        position: "top-right"
      });
      return false;
    }
    toast.info('Added successfully', INFO_TOAST);
    return true;
  }
}

export const deletePhoto = (payload) => {
  return dispatch => {
    dispatch({ type: actionType.DELETE_PHOTO_SUCCESS, payload });
    toast.info('Deleted successfully', INFO_TOAST);
  }
}
