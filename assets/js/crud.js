import {supabase} from './supabase.js';
const table=()=>supabase.from('publicacoes');
export async function listar(userId){let q=table().select('*').order('criado_em',{ascending:false});if(userId)q=q.eq('user_id',userId);const {data,error}=await q;if(error)throw error;return data;}
export async function criar(post){const {data,error}=await table().insert(post).select().single();if(error)throw error;return data;}
export async function editar(id,post){const {data,error}=await table().update(post).eq('id',id).select().single();if(error)throw error;return data;}
export async function excluir(id){const {data,error}=await table().delete().eq('id',id).select('id').single();if(error)throw error;return data;}