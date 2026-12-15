import axios from "axios";
import IUser from "../types/user.type";
import { getCurrentUser } from "./auth.service";

const API_URL = "http://localhost:8080/api/users/";

export const addTransaction = (amount: Number, date: String, discription: String, catagory: String, type: String, userId: String) => {
  return axios.put(API_URL + `addTransaction/${userId}`, {amount, date, discription, catagory, type})
    .then((response) => {
      // Keep the stored accessToken and refresh the rest of the user data
      const updatedUser: IUser = { ...getCurrentUser(), ...response.data };
      localStorage.setItem("user", JSON.stringify(updatedUser));

      return updatedUser;
    });
};
