import React from 'react';
import { motion } from 'framer-motion';
import { CONFIG } from '../config/data';
import './Books.css';

const Books = () => {
  return (
    <section id="books" className="section books-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2>Books Read</h2>
        <p className="books-subtitle">"A few stories that shaped the way I think."</p>
        
        <div className="books-grid">
          {CONFIG.books.map((book, index) => (
            <motion.div 
              key={index} 
              className="book-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="book-spine"></div>
              <div className="book-content">
                <div className="book-header">
                  <span className="book-genre">{book.genre}</span>
                  <span className={`book-status ${book.status.toLowerCase().replace(/ /g, '-')}`}>
                    {book.status}
                  </span>
                </div>
                <h3 className="book-title">{book.title}</h3>
                <h4 className="book-author">by {book.author}</h4>
                
                <div className="book-divider"></div>
                
                <p className="book-takeaway">"{book.takeaway}"</p>
                
                <div className="book-footer">
                  <span className="book-rating">Rating: {book.rating}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Books;
