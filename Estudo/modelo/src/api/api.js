// Verifica respostas HTTP e converte o corpo JSON para os dados da aplicação.
async function handleResponse(response) {
  if (!response.ok) {
    throw new Error(`Pedido à API falhou: ${response.status}`)
  }

  return response.json()
}

// Faz pedidos GET a qualquer endpoint da API.
export async function get(apiBaseUrl, endpoint) {
  const response = await fetch(`${apiBaseUrl}/${endpoint}`)
  return handleResponse(response)
}

// Envia alterações parciais para um recurso da API.
export async function patch(apiBaseUrl, endpoint, data) {
  const response = await fetch(`${apiBaseUrl}/${endpoint}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })

  return handleResponse(response)
}
