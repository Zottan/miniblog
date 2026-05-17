const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const express = require('express');
const cors = require('cors');

const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API működik');
});

app.get('/posts', async (req, res) => {

    const posts = await prisma.post.findMany({
        include: {
            comments: true
        }
    });

    res.json(posts);

});
app.post('/comments', async (req, res) => {

    const { text, postId } = req.body;

    const comment = await prisma.comment.create({
        data: {
            text,
            postId
        }
    });

    res.json(comment);

});
app.get('/create-post', async (req, res) => {

    const post = await prisma.post.create({
        data: {
            title: 'Első poszt',
            content: 'Ez az első blogbejegyzés'
        }
    });

    res.json(post);

    });

app.post('/register', async (req, res) => {

    const { username, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: {
            username,
            password: hashedPassword
        }
    });

    res.json(user);
});

app.post('/login', async (req, res) => {

    const { username, password } = req.body;

    const user = await prisma.user.findUnique({
        where: {
            username
        }
    });

    if (!user) {
        return res.status(401).json({
            error: 'Hibás felhasználó'
        });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
        return res.status(401).json({
            error: 'Hibás jelszó'
        });
    }

    const token = jwt.sign(
        { id: user.id },
        'titkoskulcs'
    );

    res.json({ token });
});

app.post('/posts', async (req, res) => {

    const { title, content } = req.body;

    const post = await prisma.post.create({
        data: {
            title,
            content
        }
    });

    res.json(post);

});

app.delete('/comments/:id', async (req, res) => {

    const commentId = Number(req.params.id);

    await prisma.comment.delete({
        where: {
            id: commentId
        }
    });

    res.json({
        message: 'Komment törölve'
    });

});

if (require.main === module) {

    app.listen(3000, () => {
        console.log('Szerver fut a 3000-es porton');
    });

}

module.exports = app;