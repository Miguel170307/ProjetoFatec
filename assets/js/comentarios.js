import {supabase} from './supabase.js';
const table=()=>supabase.from('comentarios');
export async function listarComentarios(id){const {data,error}=await table().select('*').eq('publicacao_id',id).order('criado_em');if(error)throw error;return data;}
export async function criarComentario(id,conteudo){const {data,error}=await table().insert({publicacao_id:id,conteudo}).select().single();if(error)throw error;return data;}
export async function editarComentario(id,conteudo){const {data,error}=await table().update({conteudo}).eq('id',id).select().single();if(error)throw error;return data;}
export async function excluirComentario(id){const {error}=await table().delete().eq('id',id).select('id').single();if(error)throw error;}