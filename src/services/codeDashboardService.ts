import axios from "../api/axios";

export const uploadFile = async (data:FormData) =>{
  const res = await axios.post("/medicalFile/upload",data);
  if(res.status === 200){
    return res.data;
  }
  else if(res.status === 401 ){
    return "unauthorized";
  }
 
}

export const updateMedicalFile = async ( data:object) =>{
  const res = await axios.post("/medicalFile/update-file",data);
  if(res.status === 200){
    return res.data;
  }
  else if(res.status === 401 ){
    return "unauthorized";
  }
 
}

export const getMedicalFileCount = async (startDate:string,endDate:string) =>{
  const res = await axios.get("/medicalFile/file-count?start="+startDate+"&end="+endDate);
  if(res.status === 200){
    return res.data;
  }
  else if(res.status === 401 ){
    return "unauthorized";
  }
 
}