import React, { useEffect, useState } from 'react'
import axios from 'axios'

type Route = {
  id: number
  route_id: string
  vessel_type: string
  fuel_type: string
  year: number
  ghg_intensity: number
  fuel_consumption: number
  distance: number
  total_emissions: number
}

export default function RoutesTab() {
  const [routes, setRoutes] = useState<Route[]>([])

  useEffect(() => {
    axios.get('/api/routes').then((r) => setRoutes(r.data)).catch(() => setRoutes([]))
  }, [])

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Routes</h2>
      <table className="min-w-full border">
        <thead>
          <tr>
            <th>Route ID</th>
            <th>Vessel</th>
            <th>Fuel</th>
            <th>Year</th>
            <th>GHG Intensity</th>
            <th>Fuel Consumption</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {routes.map((r) => (
            <tr key={r.id}>
              <td>{r.route_id}</td>
              <td>{r.vessel_type}</td>
              <td>{r.fuel_type}</td>
              <td>{r.year}</td>
              <td>{r.ghg_intensity}</td>
              <td>{r.fuel_consumption}</td>
              <td>
                <button className="px-2 py-1 bg-blue-600 text-white rounded">Set Baseline</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
