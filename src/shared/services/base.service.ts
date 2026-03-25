import api from "./api"

export class BaseService<T, CreateDTO = unknown, UpdateDTO = Partial<T>>  {
    public url: string
    constructor(url: string) {
        this.url = url
    }

    index = async(): Promise<T[]> => {
        try {
        const { data } = await api.get(this.url)
        return data
        } catch (error: any) {
            throw error
        }
    }

    show = async(id: string): Promise<T> => {
        try {
        const { data } = await api.get(`${this.url}/${id}`)
        return data
        } catch (error: any) {
            throw new Error(error)
        }
    }

    create = async(payload: CreateDTO): Promise<T> => {
        try {
        const { data } = await api.post(this.url, payload)
        return data
        } catch (error: any) {
            throw new Error(error)
        }
    }

    update = async(payload: UpdateDTO, id: string): Promise<T> => {
        try {
        const { data } = await api.put(`${this.url}/${id}`, payload)
        return data
        } catch (error: any) {
            throw new Error(error)
        }
    } 

     patch = async(payload: UpdateDTO, id: string): Promise<T> => {
        try {
        const { data } = await api.patch(`${this.url}/${id}`, payload)
        return data
        } catch (error: any) {
            throw new Error(error)
        }
    } 

    delete = async(id: string): Promise<void> => {
        try {
        const { data } = await api.delete(`${this.url}/${id}`)
        return data
        } catch (error: any) {
            throw new Error(error)
        }
    } 
    
}