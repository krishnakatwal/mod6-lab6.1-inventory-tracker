How does TypeScript enforce type safety in this object-oriented program?

TypeScript enforces type safety in an object-oriented program primarily at compile time by applying static typing rules to classes, objects, and their interactions. This ensures code is more predictable, easier to debug, and safer to maintain, while still allowing all valid JavaScript to run.

How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?

Inheritance helped reduce code duplication by placing shared properties and methods in a common parent class (Product). This way, PhysicalProduct and DigitalProduct only need to include the features that are unique to them, instead of repeating the shared code.

What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context?

Encapsulation and access modifiers reduce bugs, protect data integrity, improve maintainability, and provide a clear, safe interface for extending product behavior through inheritance.

If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward?

Polymorphism lets different product types be treated as the same base type (Product). Subclasses can override methods like getDetails() to customize behavior. Adding a new type, such as SubscriptionProduct, requires only creating a subclass—existing code that uses Product automatically works, making the system easy to extend and maintain.