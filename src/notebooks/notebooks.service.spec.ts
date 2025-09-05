import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksService } from './notebooks.service';
import { Notebook } from './entities/notebook.entity';
import { getRepositoryToken } from '@nestjs/typeorm';


describe('NotebooksService', () => {
  let service: NotebooksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NotebooksService,
        {
          provide: getRepositoryToken(Notebook),
          useValue: {}, // Mock vacío, puedes agregar métodos si los necesitas
        },],
    }).compile();

    service = module.get<NotebooksService>(NotebooksService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});


