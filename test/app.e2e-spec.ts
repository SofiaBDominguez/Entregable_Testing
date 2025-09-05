import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });
});

describe('Notebooks Endpoints (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET /notebooks should return an array', async () => {
    const res = await request(app.getHttpServer())
      .get('/notebooks')
      .expect(200);

    expect(Array.isArray(res.body)).toBe(true);
  });

  it('POST /notebooks should create a notebook', async () => {
    const res = await request(app.getHttpServer())
      .post('/notebooks')
      .send({ title: 'New Notebook', content: 'Notebook content' })
      .expect(201);

    expect(res.body).toMatchObject({ title: 'New Notebook' });
  });
});