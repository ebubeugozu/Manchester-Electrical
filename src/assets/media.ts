import heroCommercialImg from './images/hero_manchester_commercial_1796171555358.jpg';
import heroSocialHousingImg from './images/hero_social_housing_1796171554973.jpg';
import heroEicrTestingImg from './images/hero_eicr_testing_1796171556228.jpg';
import heroAboutEngineeringImg from './images/hero_about_engineering_1796171556707.jpg';
import heroContactTeamImg from './images/hero_contact_team_1796171557193.jpg';
import featureIsolatorImg from './images/feature_isolator_ventilation_1796171557548.jpg';

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export const MEDIA_ASSETS = {
  heroCommercial: {
    src: heroCommercialImg,
    alt: 'Qualified electrical engineer inspecting a three-phase commercial distribution board with a calibrated digital meter in Manchester',
    width: 1600,
    height: 900,
    caption: 'Illustrative commercial switchgear inspection and periodic testing environment.',
  },
  heroSocialHousing: {
    src: heroSocialHousingImg,
    alt: 'Contemporary red-brick residential social housing homes and low-rise apartments in Greater Manchester',
    width: 1600,
    height: 900,
    caption: 'Illustrative Greater Manchester residential housing stock served by planned electrical programmes.',
  },
  heroEicrTesting: {
    src: heroEicrTestingImg,
    alt: 'Electrical engineer in insulated gloves carrying out BS 7671 multifunction testing on a metal-clad UK RCBO consumer unit',
    width: 1600,
    height: 900,
    caption: 'Illustrative BS 7671 Electrical Installation Condition Report (EICR) circuit testing.',
  },
  heroAboutEngineering: {
    src: heroAboutEngineeringImg,
    alt: 'Modern Manchester commercial building atrium featuring precision-installed galvanised electrical containment and architectural lighting',
    width: 1600,
    height: 900,
    caption: 'Illustrative commercial building containment and architectural lighting installation.',
  },
  heroContactTeam: {
    src: heroContactTeamImg,
    alt: 'Electrical engineering project desk with technical schematics, specification clipboard and testing documentation in a Manchester office',
    width: 1600,
    height: 900,
    caption: 'Project specification review and tender scoping desk.',
  },
  featureIsolator: {
    src: featureIsolatorImg,
    alt: 'UK 100 amp double-pole isolator switch installed neatly alongside a modern Hager consumer unit and white surface trunking',
    width: 1200,
    height: 900,
    caption: 'Illustrative 100A double-pole isolator and consumer unit arrangement.',
  },
} as const satisfies Record<string, MediaAsset>;
