import { createContext, useReducer} from "react";


export const ThemeContext = createContext();


const initialState = {
	theme: "light",
	count: 0,
};



function reducer(state, action){
	switch(action.type){
		case "TOGGLE_THEME":
		 return { ...state, theme: state.theme === "light" ? "dark" : "light"};

		case "INCREMENT":
		 return { ...state, count: state.count + 1};

		case "DECREMENT":
		 return { ...state, count: state.count - 1};

		default:
		return state;
	}
}



export function ThemeProvider({ children }) {
	const [state, dispatch] = useReducer(reducer, initialState);


	return (
		<ThemeContext.Provider value={{ state, dispatch }}>
		{children}
		</ThemeContext.Provider>
		);
}
