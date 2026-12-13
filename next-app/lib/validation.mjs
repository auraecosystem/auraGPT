/** @typedef {{ role: "user" | "assistant", content: string }} ChatMessage */
/** @param {unknown} value @returns {value is ChatMessage[]} */
export function isValidMessages(value){
 if(!Array.isArray(value)||value.length<1||value.length>20)return false;
 return value.every(message=>message!==null&&typeof message==="object"&&(message.role==="user"||message.role==="assistant")&&typeof message.content==="string"&&message.content.trim().length>0&&message.content.length<=12000);
}