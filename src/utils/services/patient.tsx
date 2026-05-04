import { instance } from "../axiosConfig/axiosComfig";
import { patients } from "../endpoints/endpoint";

export const getPatient = async () => {
    const res = await instance.get(`${patients}`)
    return res.data
}