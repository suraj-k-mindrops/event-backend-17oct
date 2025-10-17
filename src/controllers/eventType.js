import prisma from '../config/db.js';

export const getAll = async (req, res) => {
    try {
        const eventTypes = await prisma.eventType.findMany();
        res.json(eventTypes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getById = async (req, res) => {
    try {
        const eventType = await prisma.eventType.findUnique({ where: { event_type_id: parseInt(req.params.id) } });
        res.json(eventType);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const create = async (req, res) => {
    try {
        const newEventType = await prisma.eventType.create({ data: req.body });
        res.status(201).json(newEventType);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const update = async (req, res) => {
    try {
        const updatedEventType = await prisma.eventType.update({
            where: { event_type_id: parseInt(req.params.id) },
            data: req.body
        });
        res.json(updatedEventType);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteById = async (req, res) => {
    try {
        await prisma.eventType.delete({ where: { event_type_id: parseInt(req.params.id) } });
        res.status(204).end();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
