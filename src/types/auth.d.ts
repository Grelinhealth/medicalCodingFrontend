export interface SignInData{
  username:string;
  password:string;
}

export interface AuthResponse{
  token:string,
  userDetail:{
    user_login_id:number,
    user_name:string,
    role_id:number,
    entitlement_code:string
  }
}