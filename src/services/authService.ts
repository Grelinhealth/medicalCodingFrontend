import axios from "../api/axios";
import {SignInData,AuthResponse} from "../types/auth";

export const signIn = async (data:SignInData) =>{
  const res = await axios.post<AuthResponse>("/login",data);
  return res.data;
}