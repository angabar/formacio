# Objetos

El siguiente listado de métodos aplican sobre los tipos o interfaces, y siempre devuelven otro tipo o interfaz diferente, esto es, porque al llamarse, se hace como una función `T<V>`

### El tipo `Partial`

El tipo `Partial` devuelve el tipo o interfaz recibido con todas sus propiedades a opcionales.

```typescript
type Animal = {
    name: string;
    description: string;
};

type AnotherAnimal = Partial<Animal>;

/*
AnotherAnimal = {
    name?: string;
    description?: string;
}
*/
```

### El tipo `Required`

El tipo `Required` hace lo mismo que `Partial` pero a la inversa, devuelve un tipo con todas sus propiedades obligatorias.

```typescript
type Animal = {
    name: string;
    description?: string;
};

type AnotherAnimal = Required<Animal>;

/*
AnotherAnimal = {
    name: string;
    description: string;
}
*/
```

Téngase en cuenta que el nivel de anidamiento de estos dos métodos es solo de uno, si tenemos propiedades anidadas a dos o más niveles estos métodos no actuarán sobre ellas.

### El tipo `Pick`

Este método nos permite crear otro tipo cogiendo las propiedades que le pasemos como segundo argumento.

```typescript
type Animal = {
    name: string;
    description: string;
};

type AnotherAnimal = Pick<Animal, "description">;

/*
AnotherAnimal = {
    description: string;
}
*/
```

### El tipo `Omit`

Este tipo es lo contrario de `Pick` crea un tipo con todas las propiedades del tipo o interfaz que le pasemos, pero descartando las propiedades que nosotros especifiquemos.

```typescript
type Animal = {
    name: string;
    description: string;
    age: number;
    isInDanger: boolean;
};

type AnotherAnimal = Omit<Animal, "description" | "age">;

/*
AnotherAnimal = {
    name: string;
    isInDanger: boolean;
}
*/
```

Hay una diferencia con respecto a `Pick` al método `Omit` podemos pasarle propiedades que todavía no existan en el objeto, mientras que a `Pick` no.

Crear un tipo con `Omit` además tiene la ventaja de que el tipo va a estar en constante cambio, si en el futuro se le agregan más propiedades estas estarán también en el nuevo tipo devuelto.

### `Omit` y `Pick` en uniones

Existe un comportamiento un poco esxtraño en estos dos métodos que conviene conocer, cuando intentamos hacer una unión de tipos y aplicamos `Omit` o `Pick` lo que obtendremos es un nuevo tipo con las propiedades diferenciadas eliminadas. Por ejemplo:

```typescript
type Person = {
    id: number;
    name: string;
    age: number;
};

type Animal = {
    id: number;
    name: string;
    isDanger: boolean;
};

type CommonType = Omit<Person | Animal, "id">;

/*
CommonType = {
    name: string;
}
*/
```
