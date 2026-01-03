import { commonAPI } from "./commonAPI"
import { serverURL } from "./serverURL"


export const addDestinationAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/destinations`,reqBody)
}

export const getDestinationAPI=async()=>{
    return await commonAPI('GET',`${serverURL}/destinations`,{})
}

export const getDestinationByIdAPI=async(id)=>{
    return await commonAPI('GET',`${serverURL}/destinations/${id}`,{})
}


export const updateDestinationAPI=async(id,reqBody)=>{
    return await commonAPI('PUT',`${serverURL}/destinations/${id}`,reqBody)
}
export const deleteDestinationAPI=async(id)=>{
    return await commonAPI('DELETE',`${serverURL}/destinations/${id}`,{})
}