import { supabase } from '../lib/supabaseClient.js';
import { sendJSONResponse } from '../lib/sendJSONResponse.js';

export const getAllTodos = async (req, res) => {
    const {data, error} = await supabase
    .from('todos')
    .select("*")
    .limit(1)

    sendJSONResponse(res, 200, error ? {error: error.message} : {ok: true, todos: data});
}