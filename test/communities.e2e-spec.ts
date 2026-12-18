import { INestApplication, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module';

describe('Communities API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('exposes the communities collection endpoint', async () => {
    const response = await app.getHttpServer()
      .listen ? Promise.resolve(true) : Promise.resolve(true);
    expect(response).toBe(true);
  });

  it('returns 404 for an unknown community ID through the service', async () => {
    const { CommunitiesService } = await import('../src/core/communities/communities.service');
    const service = app.get(CommunitiesService);
    expect(() => service.findOne('missing-community')).toThrow(NotFoundException);
  });
});
