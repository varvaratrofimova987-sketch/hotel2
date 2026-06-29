// Генерация случайного 4-значного числа
const generateRandomCode = () => {
  return Math.floor(1000 + Math.random() * 9000);
};

// Генерация полного кода заявки
export const generateRequestCode = (serviceCode, roomNumber) => {
  const randomNum = generateRandomCode();
  return `${serviceCode}-${roomNumber}-${randomNum}`;
};

// Сохранение заявки в localStorage
export const saveRequest = (request) => {
  const existing = localStorage.getItem('hotelRequests');
  let requests = existing ? JSON.parse(existing) : [];
  requests.unshift({ ...request, created: new Date().toISOString(), status: 'New' });
  localStorage.setItem('hotelRequests', JSON.stringify(requests));
  return request;
};