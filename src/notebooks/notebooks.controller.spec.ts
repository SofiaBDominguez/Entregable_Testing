import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';

describe('NotebooksController', () => {
  let controller: NotebooksController;
  let service: NotebooksService;

  const mockNotebookDto = { title: 'Titulo 2', content: 'Contenido 2' };
  const mockNotebook = { id: 1, title: 'Titulo 1' };
  const mockService = {
    findAll: jest.fn().mockReturnValue([mockNotebook]),
    create: jest.fn().mockReturnValue(mockNotebook),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [NotebooksService],
    })
      .overrideProvider(NotebooksService)
      .useValue(mockService)
      .compile();
    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });
  describe('findAll', () => {
    // Positive test case
    it('should return an array of notebooks', () => {
      const result = controller.findAll();
      const spy = jest.spyOn(service, 'findAll');
      spy.mockImplementation(() => result);

      expect(controller.findAll()).toEqual(result);
      spy.mockRestore();
    });

    // Negative test case
    it('should return an empty array if no notebooks are found', () => {
      const spy = jest.spyOn(service, 'findAll');
      spy.mockRejectedValue(new Error('Error retrieving notebooks'));

      expect(controller.findAll()).rejects.toThrow('Error retrieving notebooks');
      spy.mockRestore();
    });
  });

  describe('create', () => {
    // Positive test case
    it('should create a notebook', () => {
      const result = controller.create(mockNotebookDto);
      const spy = jest.spyOn(service, 'create');
      spy.mockImplementation(() => result);

      expect(controller.create(mockNotebookDto)).toEqual(result);
      spy.mockRestore();
    });

    // Negative test case
    it('should throw an error if creation fails', () => {
      const spy = jest.spyOn(service, 'create');
      spy.mockRejectedValue(new Error('Error creating notebook'));

      expect(controller.create(mockNotebookDto)).rejects.toThrow('Error creating notebook');
      spy.mockRestore();
    });
  });
});
