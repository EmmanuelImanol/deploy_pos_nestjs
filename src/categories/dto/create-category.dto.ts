import { IsString, IsNotEmpty } from 'class-validator';

export class CreateCategoryDto {
  @IsString({
    message: 'Nombre de categoría no válido',
  })
  @IsNotEmpty({
    message: 'El nombre de la categoria no puede ir vacio',
  })
  name!: string;
}
