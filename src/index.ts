export {};

// =====================  1-User =====================
class User {
    public id: number
    public name: string
    public email: string
    private password: string
    public phone: string
    protected age: number
    private notebooks: NoteBook[] = []

    constructor(
        id: number,
        name: string,
        email: string,
        password: string,
        phone: string,
        age: number
    ) {
        if (age < 18 || age > 60) {
        throw new Error("Age must be between 18 and 60")
        }

        this.id = id
        this.name = name
        this.email = email
        this.password = password
        this.phone = phone
        this.age = age
    }

    displayInfo(): void {
        console.log(`ID: ${this.id}`)
        console.log(`Name: ${this.name}`)
        console.log(`Email: ${this.email}`)
        console.log(`Phone: ${this.phone}`)
        console.log(`Age: ${this.age}`)
    }

    addNotebook(notebook: NoteBook): void {
        if (this.notebooks.includes(notebook)) {
        console.log(`Notebook "${notebook.name}" already added`)
        return
        }
        this.notebooks.push(notebook)
    }

    removeNotebook(notebookId: number): boolean {
        const index = this.notebooks.findIndex((nb) => nb.id === notebookId)
        if (index === -1) {
        console.log(`Notebook with id ${notebookId} not found`)
        return false
        }
        this.notebooks.splice(index, 1)
        return true
    }

    getNotebooks(): NoteBook[] {
        return [...this.notebooks]
    }

    displayNotebooks(): void {
        console.log(`${this.name}'s notebooks:`)
        this.notebooks.forEach((nb) => console.log(`- [${nb.id}] ${nb.name}`))
    }
}

// ===================== 2- Admin =====================
class Admin extends User {
    public role: string = "Admin"

    constructor(
        id: number,
        name: string,
        email: string,
        password: string,
        phone: string,
        age: number
    ) {
        super(id, name, email, password, phone, age)
    }

    manageNotes(action: "add" | "edit" | "delete", noteTitle: string): void {
        console.log(`Admin ${this.name} is trying to ${action} the note: "${noteTitle}"`)
    }

    displayInfo(): void {
        super.displayInfo()
        console.log(`Role: ${this.role}`)
    }
}

// ===================== 3- Note =====================
class Note {
    public id: number
    public title: string
    public content: string
    public userId: number
    public author: User

    constructor(id: number, title: string, content: string, author: User) {
        this.id = id
        this.title = title
        this.content = content
        this.author = author
        this.userId = author.id
    }

    preview(length: number = 20): string {
        if (this.content.length <= length) {
        return this.content
        }
        return this.content.slice(0, length) + "..."
    }

    getAuthorName(): string {
        return this.author.name
    }

    displayNote(): void {
        console.log(`[${this.id}] ${this.title} (by ${this.getAuthorName()})`)
        console.log(`    ${this.preview(30)}`)
    }
}

// ===================== 4- NoteBook =====================
class NoteBook {
    public id: number
    public name: string
    private notes: Note[] = []
    private nextNoteId: number = 1

    constructor(id: number, name: string) {
        this.id = id
        this.name = name
    }

    addNote(title: string, content: string, author: User): Note {
        const note = new Note(this.nextNoteId++, title, content, author)
        this.notes.push(note)
        return note
    }

    removeNote(noteId: number): boolean {
        const index = this.notes.findIndex((note) => note.id === noteId)
        if (index === -1) {
        console.log(`Note with id ${noteId} not found`)
        return false
        }
        this.notes.splice(index, 1)
        return true
    }

    getNotes(): Note[] {
        return [...this.notes]
    }

    displayNotes(): void {
        console.log(`Notebook: ${this.name}`)
        this.notes.forEach((note) => {
        console.log(`- [${note.id}] ${note.title}: ${note.preview()}`)
        })
    }
}

// ===================== 7- Storage<T> (Generic) =====================
class Storage<T> {
    private items: T[] = []

    addItem(item: T): void {
        this.items.push(item)
    }

    removeItem(item: T): boolean {
        const index = this.items.indexOf(item)
        if (index === -1) {
        console.log("Item not found")
        return false
        }
        this.items.splice(index, 1)
        return true
    }

    getAllItems(): T[] {
        return [...this.items]
    }
}



const user1 = new User(1, "Ahmed", "ahmed@mail.com", "123456", "01012345678", 25)
const admin1 = new Admin(10, "Mohamed", "mo@mail.com", "admin123", "01234567890", 30)

user1.displayInfo()
admin1.displayInfo()
admin1.manageNotes("delete", "Shopping list")

const note1 = new Note(1, "Study Plan", "Today I will study TypeScript OOP and finish the assignment", user1)
console.log(note1.preview())
console.log(note1.preview(10))

// Composition
const notebook1 = new NoteBook(1, "University")
notebook1.addNote("Study Plan", "Today I will study TypeScript OOP", user1)
notebook1.addNote("Shopping", "Milk, eggs, bread and coffee for the week", user1)
notebook1.displayNotes()
notebook1.removeNote(1)
notebook1.displayNotes()

// Aggregation
const notebook2 = new NoteBook(2, "Personal")
user1.addNotebook(notebook1)
user1.addNotebook(notebook2)
user1.displayNotebooks()
user1.removeNotebook(2)
user1.displayNotebooks()

notebook2.addNote("Ideas", "Learn React after TypeScript", user1)
notebook2.displayNotes()

// Association
const noteByAdmin = new Note(5, "Meeting", "Discuss the project deadline with the team", admin1)
noteByAdmin.displayNote()
console.log(noteByAdmin.userId)
console.log(noteByAdmin.getAuthorName())

// Generics
const numberStorage = new Storage<number>()
numberStorage.addItem(10)
numberStorage.addItem(20)
numberStorage.addItem(30)
console.log(numberStorage.getAllItems())
numberStorage.removeItem(20)
console.log(numberStorage.getAllItems())

const stringStorage = new Storage<string>()
stringStorage.addItem("TypeScript")
stringStorage.addItem("React")
console.log(stringStorage.getAllItems())

const userStorage = new Storage<User>()
userStorage.addItem(user1)
userStorage.addItem(admin1)
console.log(userStorage.getAllItems().map((u) => u.name))