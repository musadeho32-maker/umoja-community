import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { AddressInfo } from 'node:net';
import { AppModule } from '../src/app.module';

describe('Communities API (e2e)', () => {
  let app: INestApplication;
  let baseUrl: string;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    await app.listen(0);

    const address = app.getHttpServer().address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${address.port}/api`;
  });

  afterAll(async () => {
    await app.close();
  });

  it('creates and lists communities, including name search', async () => {
    const createResponse = await fetch(`${baseUrl}/communities`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Kakuma Youth',
        description: 'A community for young people',
        type: 'Youth',
      }),
    });

    expect(createResponse.status).toBe(201);
    const created = await createResponse.json() as { id: string; name: string };
    expect(created.name).toBe('Kakuma Youth');

    const listResponse = await fetch(`${baseUrl}/communities`);
    expect(listResponse.status).toBe(200);
    const communities = await listResponse.json() as Array<{ id: string }>;
    expect(communities.some((community) => community.id === created.id)).toBe(true);

    const searchResponse = await fetch(`${baseUrl}/communities?search=kakuma`);
    const searchResults = await searchResponse.json() as Array<{ id: string }>;
    expect(searchResults.some((community) => community.id === created.id)).toBe(true);
  });

  it('returns 404 when a community ID does not exist', async () => {
    const response = await fetch(`${baseUrl}/communities/not-a-real-id`);
    expect(response.status).toBe(404);
  });
});
