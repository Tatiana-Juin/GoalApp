import { creerIdUnique } from '../ids';

describe('creerIdUnique', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('génère un identifiant différent de ceux déjà utilisés', () => {
    const firstRandomValue = 0.5;
    const secondRandomValue = 0.25;
    const existingId = `123-${firstRandomValue.toString(36).slice(2, 9)}`;
    const expectedId = `123-${secondRandomValue.toString(36).slice(2, 9)}`;

    jest.spyOn(Date, 'now').mockReturnValue(123);
    jest
      .spyOn(Math, 'random')
      .mockReturnValueOnce(firstRandomValue)
      .mockReturnValueOnce(secondRandomValue);

    const id = creerIdUnique([{ id: existingId }]);

    expect(id).toBe(expectedId);
    expect(id).not.toBe(existingId);
  });
});
