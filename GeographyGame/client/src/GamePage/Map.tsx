import {
  type IAzureMapOptions,
  AuthenticationType,
  AzureMap,
} from "react-azure-maps";
import env from "../environment";

export default function Map() {
  const option: IAzureMapOptions = {
    authOptions: {
      authType: AuthenticationType.subscriptionKey,
      subscriptionKey: env.mapsKey,
    },
    language: 'auto',
    styleOverrides: {
      countryRegion: {
        borderVisible: false,
      },
      adminDistrict: {
        borderVisible: false,
      },
      adminDistrict2: {
        borderVisible: false,
      },
      buildingFootprint: {
        visible: false,
      },
      roadDetails: {
        visible: false,
      },
    },
    center: [-100, 40],
    zoom: 1.75,
    maxBounds: [-180, 5, -10, 85],
  };

  return <AzureMap options={option} />;
}
