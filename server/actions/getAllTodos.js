import { supabase } from '../supabaseClient.js';

export const getAllTodos = async () => {
    const {data, error} = await supabase
    .from('todos')
    .select("*")
    

    if (error) {
        throw new Error(error.message);
    }


    return data;
}
