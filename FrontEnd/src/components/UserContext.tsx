import { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

// 1. Define what a user looks like
type User = {
  id: string;
  name: string;
  email: string;
  // add any other properties you expect here
} | null;

// 2. Define your context type
type UserContextType = {
  user: User;
  login: (userData: Exclude<User, null>) => void;
  logout: () => void;
};

// 3. Define props type
type UserProviderProps = {
  children: ReactNode;
};

//we first create and export (export so others can import) the context
// this is essentially a SHARED DATA CONTAINER that our other components can tap into using useContext
export const UserContext = createContext<UserContextType | undefined>(
  undefined
);

//this exports react component UserProvider. It takes children and gives them access to the context.
//note we use this UserProvider compoennt in App.js
export const UserProvider = ({ children }: UserProviderProps) => {
  //user state starts as null (no user logged in initially)
  const [user, setUser] = useState<User>(null);

  //useEffect checks our local Storage. Lets users stay logged in between page refreshes (persistence)
  //note for later: login page will need to store user info in local Storage for this to work.
  useEffect(() => {
  const storedUser = localStorage.getItem('user');
  if (storedUser) {
    setUser(JSON.parse(storedUser));
  } else {
    // TEMPORARY FAKE USER FOR DEV
    const fakeUser = {
      id: '1',
      name: 'Dev User',
      email: 'dev@example.com',
    };
    setUser(fakeUser);
    localStorage.setItem('user', JSON.stringify(fakeUser));
  }
}, []);

  //what we call on login page after a successful login:
  //takes userData and
  const login = (userData: Exclude<User, null>) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  //what we call on login page after a logout button pushed. resets user and local storage.
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  //renders our usercontext, which wraps the whole app so we have access everywhere
  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};
