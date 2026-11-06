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

### Inferencia de `let` vs `const`

Cuando declaramos una variable con `let` Typescript tiene en cuenta que esta puede cambiar, a diferencia de si usamos una `const`

Imaginemos el caso de una función que recibe un parámetro que puede ser de dos tipos `"blue" | "red"` y declaramos una variable `let` con el valor `blue` si lo pasamos a la función tendremos un error, mientras que si usamos `const` no, esto es porque al usar `let` Typescript entiende que el valor puede cambiar a futuro, mientras que con `const` no.

```typescript
let letColor = "blue";
const constColor = "blue";

const printColor = (color: "blue" | "red") => console.log(color);

printColor(letColor); // error
printColor(constColor); // ok
```

### Inferencia en objetos

Con los objetos tenemos el mismo caso, aunque estos sean declarados con `const` sus propiedades pueden cambiar, y Typescript lo tendrá en cuenta.

```typescript
const myItem = {
    status: "blue",
};

const printStatusColor = (color: { status: "blue" | "red" }) =>
    console.log(color);

printStatusColor(myItem); // error
```

Para solventarlo tenemos que indicarle a Typescript que el objeto será del tipo determinado y no otro.

```typescript
const myItem: { status: "blue" | "red" } = {
    status: "blue",
};
```

Lo mismo ocurre con tuplas y listados.

### Solo lectura en objetos

Podemos definir propiedades de solo lectura usando `readonly` o definir un objeto en su conjunto con `Readonly<T>`

```typescript
type test = {
    readonly name: string;
    age: number;
};

type Album = {
    name: string;
    year: number;
};

Readonly<Album>;
```

A tener en cuenta dos cosas:

1. El `Readonly` global solo afecta al primer nivel de anidamiento.
1. Esta propiedad de solo lectura afecta solo en tiempo de compilado, no en tiempo de ejecución, el código compila a javascript, el cual no tiene propiedades de solo lectura.

### Solo lectura en listados

Podemos definir listados de solo lectura con `readonly string[]` o `ReadonlyArray<T>`

Esto evita que se puedan usar métodos que muten un listado como `push` o `pop` pero nos permite usar `map` o `forEach`

Los listados de solo lectura solo funcionan son otros listados de solo lectura, mientras que los que no son solo lectura pueden ser admitidos en todas partes.

```typescript
const mutableList: string[] = ["a", "b"];
const readonlyList: readonly string[] = ["a", "b"];

const printList = (list: string[]) => console.log(list);

printList(mutableList); // ok
printList(readonlyList); // error
```

### El problema con los objetos

Los objetos funcionan de una forma diferente, un objeto con propiedades solo lectura puede enviarse a una función que permita objetos con propiedades que no sean solo lectura e inlcuso modificar sus propiedes dentro.

```typescript
const readonlyItem: {
    readonly name: string;
} = {
    name: string,
};

const mutableFunction = (item: { name: string }) => {
    item.name = "foo";
};

mutableFunction(readonlyItem); // ok
```

### Tuplas de solo lectura

Para tipar una tupla como solo lectura, utilizaremos la siguiente sintáxis:

```typescript
type readonlyTuple = readonly [number, number];
```

### Inmutabilidad en profundidad

Una forma de convertir un objeto como inmutable de manera recursiva es mediante el uso de `as const`

```typescript
const configParams = {
    language: "es",
    units: {
        length: "m",
        area: "ft",
    },
} as const;
```

Ahora el acceso a `configParams.units.area` también está protegido contra cambios. Un detalle importante, esta protección es solo en tiempo de compilación, no en tiempo de ejecución.

### Combinar `as-const` con anotaciones

Ten en cuenta que en el caso de que combines una anotación (tipo) con un `as-const` la anotación prevalecerá y la protección dejará de aplicarse.

```typescript
const album: AlbumType = {
    name: "test",
} as const;

album.name = "foo"; // ok
```

### Combinar `as-const` con `Object.freeze`

`Object.freeze` proporciona inmutabilidad solo al primer nivel de anidación, mientras que `as-const` permite poder proteger todas las propiedades de manera recursiva.

`Obejct.freeze` permite proteger en tiempo de ejecución, mientras que `as-const` solo en tiempo de compilación.

### Referencias

Las referencias nunca se protegen con `as-const` ni con `Object.freeze` ni con `readonly`

```typescript
const location = {
    name: "test",
};

const user = {
    name: "foo",
    location,
} as const;

user.location.name = "boo"; // ok
```
