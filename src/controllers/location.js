import prisma from '../config/db.js';

export const getAll = async (req, res) => {
    try {
        const locations = await prisma.location.findMany();
        res.json(locations);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getById = async (req, res) => {
    try {
        const location = await prisma.location.findUnique({ where: { location_id: parseInt(req.params.id) } });
        res.json(location);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const create = async (req, res) => {
    try {
        const newLocation = await prisma.location.create({ data: req.body });
        res.status(201).json(newLocation);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const update = async (req, res) => {
    try {
        const updatedLocation = await prisma.location.update({
            where: { location_id: parseInt(req.params.id) },
            data: req.body
        });
        res.json(updatedLocation);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteById = async (req, res) => {
    try {
        await prisma.location.delete({ where: { location_id: parseInt(req.params.id) } });
        res.status(204).end();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
