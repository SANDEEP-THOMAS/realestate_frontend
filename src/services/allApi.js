import { commonApi } from "./commonApi"
import { serverurl } from "./serverurl"



// registerApi
export const registerApi = async(reqBody)=>{
    return commonApi('POST',`${serverurl}/register`,reqBody)
}

// logi Api 
export const loginApi = async(reqBody)=>{
    return commonApi('POST',`${serverurl}/login`,reqBody)
}

// api to get homeproperty
export const homePropertyApi = async()=>{
    return commonApi('GET',`${serverurl}/home-property`)
}

// -----------------------users-----------------

// api to add a property

export const addPropertyApi = async(reqBody,reqHeader)=>{
    return commonApi('POST',`${serverurl}/add-property`,reqBody,reqHeader)
}

// api to get all property- user

export const allPropertyUserApi = async(reqHeader ,searchkey)=>{
    return await commonApi('GET',`${serverurl}/all-property-user?search=${searchkey}`,"",reqHeader)
}
// api to view a property

export const viewPropertyApi = async(id)=>{
    return await commonApi('GET',`${serverurl}/view-property/${id}`)
}

// api to view user added properties
export const myPropertiesApi = async (reqHeader) => {
  return await commonApi("GET", `${serverurl}/my-properties`, "", reqHeader);
};

// api to delete a property
export const deletePropertyApi = async (id, reqHeader) => {
  return await commonApi("DELETE", `${serverurl}/properties/${id}`, {}, reqHeader);
};

// // Get all properties (for admin)
export const adminGetPropertiesApi = async () => {
  return await commonApi("GET", `${serverurl}/admin/properties`, "");
};

// Get properties count (for dashboard)
export const getPropertiesCountApi = async () => {
  return await commonApi("GET", `${serverurl}/admin/properties/count`, "");
};

// get property stats (monthly growth for dashboard chart)
export const getPropertyStatsApi = async () => {
  return await commonApi("GET", `${serverurl}/admin/property-stats`);
};

// get total users count (admin dashboard)
export const getUsersCountApi = async () => {
  return await commonApi("GET", `${serverurl}/admin/user-stats`);
};

// Approve property
export const approvePropertyApi = async (id) => {
  return await commonApi("PUT", `${serverurl}/admin/properties/${id}/approve`, {});
};

// Reject property
export const rejectPropertyApi = async (id) => {
  return await commonApi("PUT", `${serverurl}/admin/properties/${id}/reject`, {});
};

// Get all users
export const adminGetUsersApi = async () => {
  return await commonApi("GET", `${serverurl}/admin/users`, "");
};

// Block a user
export const blockUserApi = async (id) => {
  return await commonApi("PUT", `${serverurl}/admin/users/${id}/block`, {});
};

// Unblock a user
export const unblockUserApi = async (id) => {
  return await commonApi("PUT", `${serverurl}/admin/users/${id}/unblock`, {});
};
