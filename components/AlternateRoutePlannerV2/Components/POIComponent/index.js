import {
  TableContainer,
  StyledTable,
  TableHeader,
  TableHeaderCell,
  TableRow,
  CategoryCell,
  CategoryIcon,
  CategoryName,
  TableCell,
  TableCellCenter,
  ColorDot,
} from "./element";
import { getRouteColor } from "../../constant";

const POIComponent = ({ routes, routesEsri }) => {
  const allCategories = [
    ...new Set(
      routes.flatMap((route) =>
        route.amenities_category ? Object.keys(route.amenities_category) : []
      )
    ),
  ];

  return (
    <TableContainer>
      <StyledTable>
        <TableHeader>
          <TableRow>
            <TableHeaderCell $routeCount={routes.length}>
              Point of Interest
            </TableHeaderCell>
            {routes.map((route) => (
              <TableHeaderCell key={route.rank}>
                <ColorDot $color={getRouteColor(route.rank).primary} />
              </TableHeaderCell>
            ))}

            {routesEsri.map((route) => (
              <TableHeaderCell key={route.rank}>
                <ColorDot $color={getRouteColor(route.rank).primary} />
              </TableHeaderCell>
            ))}
          </TableRow>
        </TableHeader>
        <tbody>
          {allCategories.map((category) => (
            <TableRow key={category}>
              <TableCell>
                <CategoryCell>
                  <CategoryIcon
                    src={`/icons_maki/${category}.svg`}
                    alt={category}
                    onError={(e) => {
                      e.target.src = "/icons/close.svg";
                    }}
                  />
                  <CategoryName>
                    {category
                      .split("_")
                      .map(
                        (word) => word.charAt(0).toUpperCase() + word.slice(1)
                      )
                      .join(" ")}
                  </CategoryName>
                </CategoryCell>
              </TableCell>
              {routes.map((route) => (
                <TableCellCenter key={`${route.rank}-${category}`}>
                  {route.amenities_category?.[category] || 0}
                </TableCellCenter>
              ))}
              {routesEsri.map((route) => (
                <TableCellCenter key={`${route.rank}-${category}`}>
                  {route.amenities_category?.[category] || 0}
                </TableCellCenter>
              ))}
            </TableRow>
          ))}
        </tbody>
      </StyledTable>
    </TableContainer>
  );
};

export default POIComponent;
