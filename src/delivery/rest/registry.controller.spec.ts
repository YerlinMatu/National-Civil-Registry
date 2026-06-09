import { RegistryController } from './registry.controller';
import { Registry } from '../../application/usecase/registry.usecase';
import { InvalidGenderException } from '../../domain/exceptions/invalid-gender.exception';
import { Gender } from '../../domain/model/gender.enum';
import { RegisterResult } from '../../domain/model/register-result.enum';

describe('RegistryController unit behavior', () => {
  let controller: RegistryController;
  let registry: jest.Mocked<Pick<Registry, 'registerVoter'>>;

  beforeEach(() => {
    registry = { registerVoter: jest.fn() };
    controller = new RegistryController(registry as unknown as Registry);
  });

  it('retorna el resultado generado por el caso de uso', () => {
    registry.registerVoter.mockReturnValue(RegisterResult.VALID);

    const result = controller.register({
      name: 'Ana',
      id: 100,
      age: 30,
      gender: 'FEMALE',
      alive: true,
    });

    expect(result).toBe(RegisterResult.VALID);
    expect(registry.registerVoter).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Ana',
        id: 100,
        age: 30,
        gender: Gender.FEMALE,
        alive: true,
      }),
    );
  });

  it('lanza excepción de género inválido ante un valor desconocido', () => {
    expect(() =>
      controller.register({
        name: 'Ana',
        id: 100,
        age: 30,
        gender: 'DESCONOCIDO',
        alive: true,
      }),
    ).toThrow(InvalidGenderException);
  });
});
