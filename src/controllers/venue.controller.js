const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class वेन्यू {
    async getAll(req, res) {
        try {
            const venues = await prisma.venue.findMany();
            res.json(venues);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async getById(req, res) {
        try {
            const venue = await prisma.venue.findUnique({ where: { venue_id: parseInt(req.params.id) } });
            res.json(venue);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async create(req, res) {
        try {
            const newVenue = await prisma.venue.create({ data: req.body });
            res.status(201).json(newVenue);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async update(req, res) {
        try {
            const updatedVenue = await prisma.venue.update({
                where: { venue_id: parseInt(req.params.id) },
                data: req.body
            });
            res.json(updatedVenue);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async delete(req, res) {
        try {
            await prisma.venue.delete({ where: { venue_id: parseInt(req.params.id) } });
            res.status(204).end();
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = new वेन्यू();
