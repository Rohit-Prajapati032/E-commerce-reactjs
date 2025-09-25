import { create } from "zustand";

/**
 * @typedef {Object} UserModel
 * @property {string} displayName
 * @property {string} email
 * @property {string} photoURL
 * @property {string} phone
 * @property {boolean} isAuthenticated
 * @property {(user: UserModel) => void} setUser
 * @property {() => void} clearUser
 */

export const useUserStore = create((set) => ({
  displayName: "",
  email: "",
  photoURL: "",
  phone: "",
  isAuthenticated: false,

  setUser: (user) =>
    set({
      displayName: user.displayName,
      email: user.email,
      photoURL: user.photoURL,
      phone: user.phone,
      isAuthenticated: true,
    }),

  clearUser: () =>
    set({
      displayName: "",
      email: "",
      photoURL: "",
      phone: "",
      isAuthenticated: false,
    }),
}));
