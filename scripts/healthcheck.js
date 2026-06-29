const port = process.env.PORT ?? '3000';
const response = await fetch(`http://127.0.0.1:${port}/health`);

if (!response.ok) {
  throw new Error(`Healthcheck failed with status ${response.status}`);
}

const body = await response.json();
if (body.status !== 'ok') {
  throw new Error('Healthcheck returned an invalid response');
}
