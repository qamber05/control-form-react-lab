import { useState } from 'react';
const Bookshelf = () => {
    const [books, setBooks] = useState([
        { title: 'Fourth Wing', author: 'Rebecca Yarros' },
        { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
    ]);
    const [newBook, setNewBook] = useState({
        title: '',
        author: '',
    })


    const handleInputChange = (event) => {
        console.log('Change handler has run!')
        setNewBook({ ...newBook, [event.target.name]: event.target.value })
    }


    const handleSubmit = (event) => {
        event.preventDefault()
        setBooks([...books, newBook])
        setNewBook({
            title: '',
            author: ''
        })
    }
    return (
        <>

            <div className="bookshelfDiv">
                <div className="formDiv">
                    <h3>Add a Book</h3>
                    <form onSubmit={handleSubmit}>
                        <label> Title:
                            <input
                                value={newBook.title}
                                name='title'
                                onChange={handleInputChange}
                            />
                        </label>
                        <br />

                        <label>
                            Author:
                            <input
                                value={newBook.author}
                                name='author'
                                onChange={handleInputChange} />
                        </label>
                        <button type='submit'>Submit</button>
                    </form>
                </div>
                <div className="bookCardsDiv">{/* Book cards will display here */}
                    {books.map((book, index) => {
                        return (
                            <div key={index} className="bookCard">
                                <h3>{book.title}</h3>
                                <p>by {book.author}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </>
    )
}
export default Bookshelf