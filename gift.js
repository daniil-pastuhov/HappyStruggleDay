/* Со временем ты всё меньше пишешь код, а всё больше текст. 
Хочу убедиться, что ты помнишь основы и желаю, чтобы ты не переставал видеть суть в мелочах, чтобы увидеть всю картину целиком.
*/

const secretChunks = [
  { order: 6, text: 'C90LjR' },
  { order: 2, text: 'TQvdGR' },
  { order: 8, text: 'HRgNC+' },
  { order: 1, text: '0KEg0L' },
  { order: 9, text: 'IQ==' },
  { order: 4, text: 'DQvtC2' },
  { order: 7, text: 'jywg0L' },
  { order: 3, text: '0Lwg0Y' },
  { order: 5, text: '0LTQtd' }
];

secretChunks.sort((a, b) => a.order > b.order);
const encodedString = secretChunks.map(chunk => chunk.text).join('');

try {
  const bytes = Uint8Array.from(atob(encodedString), c => c.charCodeAt(0));
  const decodedPassword = new TextDecoder().decode(bytes);
  console.log("Молодец! Твой пароль:");
  console.log(decodedPassword);
} catch (e) {
  console.log("Йоооу.. Надеюсь, ты видишь этот текст не в консоли(");
}