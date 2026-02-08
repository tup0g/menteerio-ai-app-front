export interface IUser {
  id: string;
  email: string;
  nickname?: string;
  avatar?: string;
}

export interface ILoginRequest {
  email: string;
  password?: string;
}

export interface IAuthResponse {
  token: string;
  user: IUser;
}