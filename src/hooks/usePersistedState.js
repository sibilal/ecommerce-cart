import { useState, useEffect } from 'react';
// Custom hook to persist state in localStorage
function usePersistedState(key, initialValue) {
  // Initialize state from localStorage or use initialValue
  const [state, setState]= useState(() => {
    try {
      const item= window.localStorage.getItem(key);
      return item ? JSON.parse(item): initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`,error);
      return initialValue;
    }});
  // Update localStorage whenever state changes
  useEffect(()=>{
    try{
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch (error){
      console.error(`Error setting localStorage key "${key}":`,error);
    }
  },[key, state]);
  return [state, setState];}
export default usePersistedState;