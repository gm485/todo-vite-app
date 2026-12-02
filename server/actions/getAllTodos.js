import { supabase } from '../supabaseClient.js';
import { sendJSONResponse } from '../sendJSONResponse.js';

export const getAllTodos = async () => {
    const {data, error} = await supabase
    .from('todos')
    .select("*")
    .limit(1)

    if (error) {
        sendJSONResponse(res, 500, {error: error.message});
        return [];
    }


    return data;
}