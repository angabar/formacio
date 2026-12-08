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

### Propiedades protegidas

Una propiedad `protected` es aquella que solo es accesible por la propia clase, y por aquellas clases que hereden de esta, pero no por la externas.

### Sobreescritura de métodos segura

Cuando heredamos de una clase, podemos sobreescribir los métodos de esta empleando el mismo nombre.

```ts
class Animal {
    bark() {
        // ...
    }
}

class Dog {
    bark() {
        // ...
    }
}
```

El problema es que si la clase padre cambia el nombre del método, la clase que hereda no se enterará y seguirá apuntando al nombre antíguo.

Para evitar esto, usaremos `override` en el método de la clase hija, de este modo en el momento en que la clase padre modifique el nombre y no coincida Typescript devolverá error.

```ts
class Dog {
    override bark() {
        // ...
    }
}
```

Podemos forzar a que Typescript nos pida poner `override` siempre que un nombre de método coincida con la opción `noImplicitOverride` a `tue`

### Implementación de interfaces

Podemos definir plantillas que deberán seguir las clases usando interfaces, el libro recomienda que los nombres de estas empiecen por `I` como `IAnimal`

Se pueden implementar múltiples interfaces al mismo tiempo separándose por comas.

```ts
interface IAnimal {
    name: string;
    age: number;
    bark: () => void;
}

class Dog implements IAnimal {
    private name: string;
    private age: number;

    bark() {
        // ...
    }
}
```

### Clases abstractas

Una clase abstracta es aquella clase que permite la herencia y la obligatoriedad de implantación a todas aquellas clases que hereden de esta, para que sea obligatorio un método o propiedad usaremos `abstract` delante de este, para que sea heredable como tal no pondremos nada.

```ts
abstract class Animal {
    abstract name: string;

    abstract speak(): void;

    eat(): void {
        console.log("Estoy comiendo");
    }
}

class Dog extends Animal {
    private name: string;

    override speak(): void {
        console.log("¡Guau!");
    }
}
```

Las clases abstractas no se pueden instanciar.

### `get` y `set`

Un `get` es una forma de obtener información de una clase a través de uno de sus métodos.

```ts
class Dog {
    get bark() {
        console.log("guau!");
    }
}
```

Este método será accesible como una propiedad, la idea del `get` es que no está pensado para recibir parámetros, por lo que no necesita los paréntesis a la hora de ser llamado.

```ts
const myDog = new Dog();

myDog.bark;
```

Un `set` es una forma de proporcionar esa información, al igual que con el `get` el `set` no usa paréntesis al ser llamado.

```ts
class Dog {
    #name: string;

    set name(updatedName: string) {
        this.name = name;
    }
}
```
