import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const BreadCrumbs = () => {
  const { pathname } = useLocation()
  const segments = pathname.split("/").filter(Boolean) // bo‘sh bo‘laklarni olib tashlaymiz

  return (
    <div className="bread-crumb flex items-center gap-2 pl-21">
      <Link to="/" className="text-blue-600 hover:underline">Home</Link>

      {segments.map((segment, index) => {
        const to = "/" + segments.slice(0, index + 1).join("/") // to‘liq path yasash
        const isLast = index === segments.length - 1

        return (
          <React.Fragment key={to}>
            <span>&#10095;</span>
            {isLast ? (
              <span className="font-semibold capitalize">{segment}</span>
            ) : (
              <Link
                to={to}
                className="text-blue-600 hover:underline capitalize"
              >
                {segment}
              </Link>
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}

export default React.memo(BreadCrumbs)
