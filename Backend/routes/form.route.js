import express from "express";
import Form from "../models/form.model.js"
import Response from "../models/response.model.js";

const router = express.Router();

router.get('/forms', async (req, res) => {
  try {
    const forms = await Form.find().sort({ createdAt: -1 });
    res.json(forms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single form by ID
router.get('/forms/:id', async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }
    res.json(form);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new form
router.post('/create-forms', async (req, res) => {
  try {
    const form = new Form({
      title: req.body.title,
      fields: req.body.fields || [],
      status: 'open'
    });
    const newForm = await form.save();
    res.status(201).json(newForm);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update form
router.put('/update-forms/:id', async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }
    
    if (req.body.title) form.title = req.body.title;
    if (req.body.fields) form.fields = req.body.fields;
    if (req.body.status) form.status = req.body.status;
    
    const updatedForm = await form.save();
    res.json(updatedForm);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete form
router.delete('/delete-forms/:id', async (req, res) => {
  try {
    // First, delete all responses associated with this form
    await Response.deleteMany({ formId: req.params.id });
    
    // Then delete the form
    const deletedForm = await Form.findByIdAndDelete(req.params.id);
    
    if (!deletedForm) {
      return res.status(404).json({ message: 'Form not found' });
    }
    
    res.json({ 
      message: 'Form deleted successfully',
      deletedForm: deletedForm
    });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Submit form response
router.post('/responses', async (req, res) => {
  try {
    const { formId, responses } = req.body;
    
    const form = await Form.findById(formId);
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }
    
    if (form.status === 'closed') {
      return res.status(400).json({ message: 'Form is closed' });
    }
    
    const response = new Response({
      formId,
      responses: new Map(Object.entries(responses))
    });
    
    const newResponse = await response.save();
    res.status(201).json(newResponse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
