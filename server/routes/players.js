const express = require('express')

const pool = require('../utils/db')
const result = require('../utils/result')

const router = express.Router()

router.post('/add', (req, res) => {
    const {
        name,
        age,
        country,
        role,
        matches,
        runs,
        wickets,
        batting_style,
        bowling_style,
        team } = req.body
    const sql = `INSERT INTO players(name,
        age,
        country,
        role,
        matches,
        runs,
        wickets,
        batting_style,
        bowling_style,
        team ) VALUES (?,?,?,?,?,?,?,?,?,?)`
    pool.query(sql, [name,
        age,
        country,
        role,
        matches,
        runs,
        wickets,
        batting_style,
        bowling_style,
        team], (error, data) => {
            res.send(result.createResult(error, data))
        })
})

router.get('/', (req, res) => {
    const sql = `SELECT * FROM players`

    pool.query(sql, (error, data) => {
        res.send(result.createResult(error, data))
    })
})

router.delete('/delete/:id', (req, res) => {
    const { id } = req.params

    const sql = `DELETE FROM players WHERE id = ?`
    pool.query(sql, [id], (error, data) => {
        res.send(result.createResult(error, data))
    })
})

router.put('/update/:id', (req, res) => {
    const { id } = req.params
})

module.exports = router