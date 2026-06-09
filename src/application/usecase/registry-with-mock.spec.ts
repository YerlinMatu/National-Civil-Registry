import { Registry } from './registry.usecase';
import { RegistryRepositoryPort } from '../port/out/registry-repository.port';
import { RegistryPersistenceException } from '../../domain/exceptions/registry-persistence.exception';
import { Gender } from '../../domain/model/gender.enum';
import { Person } from '../../domain/model/person.entity';
import { RegisterResult } from '../../domain/model/register-result.enum';

/**
 * Escenarios con repositorio simulado para aislar el caso de uso y verificar
 * decisiones de aplicación sin abrir una conexión de base de datos.
 */
describe('Registry registration flow with mocked repository', () => {
  let repo: jest.Mocked<RegistryRepositoryPort>;
  let registry: Registry;

  beforeEach(() => {
    repo = {
      initSchema: jest.fn(),
      existsById: jest.fn(),
      save: jest.fn(),
      findById: jest.fn(),
      deleteAll: jest.fn(),
    };
    registry = new Registry(repo);
  });

  /**
   * Propósito: verificar que no se intenta guardar cuando el identificador ya existe.
   */
  it('evita guardar cuando el ID ya existe', () => {
    // Arrange
    repo.existsById.mockReturnValue(true);
    const person = new Person('Ana', 7, 25, Gender.FEMALE, true);

    // Act
    const result = registry.registerVoter(person);

    // Assert
    expect(result).toBe(RegisterResult.DUPLICATED);
    expect(repo.save).not.toHaveBeenCalled();
  });

  /**
   * Propósito: comprobar que una persona válida genera una única operación de guardado.
   */
  it('guarda los datos cuando la persona es válida', () => {
    // Arrange
    repo.existsById.mockReturnValue(false);
    const person = new Person('Carlos', 200, 25, Gender.MALE, true);

    // Act
    const result = registry.registerVoter(person);

    // Assert
    expect(result).toBe(RegisterResult.VALID);
    expect(repo.save).toHaveBeenCalledWith(200, 'Carlos', 25, true);
    expect(repo.save).toHaveBeenCalledTimes(1);
  });

  /**
   * Propósito: confirmar que un fallo de guardado se transforma en una excepción controlada.
   */
  it('propaga error controlado ante fallo de persistencia', () => {
    // Arrange
    repo.existsById.mockReturnValue(false);
    repo.save.mockImplementation(() => {
      throw new Error('SQLITE_CONSTRAINT');
    });
    const person = new Person('María', 300, 30, Gender.FEMALE, true);

    // Act & Assert
    expect(() => registry.registerVoter(person)).toThrow(
      RegistryPersistenceException,
    );
    expect(() => registry.registerVoter(person)).toThrow(/Persistencia:/);
    expect(repo.save).toHaveBeenCalled();
  });
});
