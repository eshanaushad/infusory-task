import commonAPI from "./commonAPI";
import { serverURL } from "./serverURL";

export const UploadModelsAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/uploadmodels`,reqBody)
}

export const GetModelsAPI = async(reqBody)=>{
    return await commonAPI('GET',`${serverURL}/api/allmodels`,reqBody)
}

export const DeleteModelsAPI = async(id)=>{
    return await commonAPI('DELETE',`${serverURL}/api/deletemodel/${id}`,{})
}
