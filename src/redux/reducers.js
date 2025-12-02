import { SET_USER_INFO } from './action'

const initialState = {
  name: 'Guest',
  status: 'offline',
}

const rootReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_USER_INFO:
      return {
        ...state,
        name: action.payload.name,
        status: action.payload.status,
      }

    default:
      return state
  }
}

export default rootReducer
