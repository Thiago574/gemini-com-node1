import { GoogleGenerativeAI } from '@google/generative-ai';

//AIzaSyDVNfsBUwLgOGkaCp7rjR1weUBu5VlSbk0

export async function inicializaModelo(modelo) {
  //const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);// Adiciona o token de API do Gemini
  const genAI = new GoogleGenerativeAI("AIzaSyDVNfsBUwLgOGkaCp7rjR1weUBu5VlSbk0");
  const model = genAI.getGenerativeModel({ model: modelo});
  return model;
}