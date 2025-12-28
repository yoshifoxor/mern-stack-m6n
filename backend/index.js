const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const connectDB = require('./utils/database');
connectDB();
const { ItemModel } = require('./utils/schemaModels');

// Item functions
// Create Item
app.post('/item/create', async (req, res) => {
  try {
    await connectDB();
    await ItemModel.create(req.body);
    res.status(200).json({ message: 'Item created successfully' });
  } catch (err) {
    res
      .status(400)
      .json({ message: 'Error creating item', error: err.message });
  }
});

// Read All Items
app.get('/', async (req, res) => {
  try {
    await connectDB();
    const allItems = await ItemModel.find();
    return res
      .status(200)
      .json({ message: 'アイテム読み取り成功（オール）', allItems: allItems });
  } catch (err) {
    return res.status(400).json({ message: 'アイテム読み取り失敗（オール）' });
  }
});

// Read Single Item
app.get('/item/:id', async (req, res) => {
  try {
    await connectDB();
    const singleItem = await ItemModel.findById(req.params.id);
    return res.status(200).json({
      message: 'アイテム読み取り成功（シングル）',
      singleItem: singleItem,
    });
  } catch (err) {
    return res
      .status(400)
      .json({ message: 'アイテム読み取り失敗（シングル）' });
  }
});

// Update Item
app.put('/item/update/:id', async (req, res) => {
  try {
    await connectDB();
    const singleItem = await ItemModel.findById(req.params.id);
    if (singleItem.email === req.body.email) {
      await ItemModel.updateOne({ _id: req.params.id }, req.body);
      return res.status(200).json({ message: 'アイテム編集成功' });
    } else {
      throw new Error();
    }
  } catch (err) {
    return res.status(400).json({ message: 'アイテム編集失敗' });
  }
});

// Delete Item
app.delete('/item/delete/:id', async (req, res) => {
  try {
    await connectDB();
    const singleItem = await ItemModel.findById(req.params.id);
    if (singleItem.email === req.body.email) {
      await ItemModel.deleteOne({ _id: req.params.id });
      return res.status(200).json({ message: 'アイテム削除成功' });
    } else {
      throw new Error();
    }
  } catch (err) {
    return res.status(400).json({ message: 'アイテム削除失敗' });
  }
});

// User functions
// Register User
// Login User

app.listen(5050, () => {
  console.log('Listening on localhost port 5050');
});
