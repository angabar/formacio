# Clases

Una clase es una encapsulación de lógica que queremos tener para reutilizar, la cual representa la abstracción de una entidad.

```typescript
class Person {
    id: number;
    name: string;

    constructor({ id, name }) {
        this.id = id;
        this.name = name;
    }
}
```

Lo bueno de las clases en Typescript es que pueden ser usadas como tipos:

```ts
const logPersonId = (person: Person) => {
    console.log(person.id);
};
```

### Inicialización de propiedades

Las propiedades pueden ser inicializadas al definirse y en el constructor, el constructor se ejecuta después, por lo que podemos sobreescribirlas.

```ts
class Person {
    id = 1;
    name = "foo";

    constructor({ id, name }) {
        // Aquí sobreescribiremos lo definido anteriormente
        this.id = id;
        this.name;
    }
}
```

### Propiedades constantes y opcionales

Para definir una propiedad como constante usaremos `readonly` y para definirla como opcional `?`

```ts
class Person {
    readonly id: number;
    name: stirng;
    age?: number;

    constructor({ id, name, age }) {
        // Las propiedades readonly solo se pueden definir UNA vez, en el constructor
        this.id = id;
        this.name = name;
        this.age = age;
    }
}
```

### Propiedades privadas y públicas

Por defecto las propiedades de una clase son públicas, puedes ser accedidas desde cualquier parte de la aplicación, para definirlas como privadas y que solo puedan ser accedidas por la clase que las posee, usaremos `private` o `#`

La diferencia entre `private` y `#` es que `private` define la variable como privada en tiempo de compilación, no en tiempo de ejecución, mientras que `#` define la propiedad como privada en ambos campos.

```ts
class Person {
    private id number;
}

class Person {
    #id: number;
}
```

### Métodos

Los métodos nos permiten añadir lógica a la clase, se pueden definir de dos maneras, la forma en la que lo hagamos definirá la forma en la que actua `this`

```ts
class Person {
    id: number;

    constructor({ id }) {
        this.id = id;
    }

    logId() {
        // Referencia al objeto que creamos con la clase
        console.log(this.id);
    }

    logId = () => {
        // Referencia a la clase en si
        console.log(this.id);
    };
}
```

### Herencia

Podemos heredar las propiedades y métodos de una clase existente con el uso de `extends` teniendo en cuenta un par de aspectos:

1. Cuando lo hagamos, las propiedades al definir la clase hija tienen que recibir también las propiedades de la clase padre.
1. El constructor de la clase padre es llamado usando el método `super()`

```ts
class SuperClass {
    id: number;

    constrcutor({ id }) {
        this.id = id;
    }
}

class SubClass extends SuperClass {
    name: string;

    cosntructor({ id, name }) {
        super({ id });

        this.name = name;
    }
}
```
