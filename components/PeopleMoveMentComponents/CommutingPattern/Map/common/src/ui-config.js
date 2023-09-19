/*
 * Copyright (c) Flowmap.gl contributors
 * Copyright (c) 2018-2020 Teralytics
 * SPDX-License-Identifier: Apache-2.0
 */

import {FlowmapLayer} from '@flowmap.gl/layers';
import {COLOR_SCHEMES} from '@flowmap.gl/data';

export const UI_INITIAL = {
  darkMode: true,
  colorScheme: [
    '#D3B5FF99',
    '#96d2a4',
    '#6dbc90',
    '#4da284',
    '#36877a',
    '#266b6e',
    '#6E63E5E5',
  ],
  highlightColor: '#ff9b29',
  opacity: 1.0,
  fadeEnabled: true,
  fadeOpacityEnabled: false,
  fadeAmount: 50,
  clusteringEnabled: true,
  clusteringAuto: true,
  clusteringLevel: 5,
  clusteringMethod: 'HCA',
  animationEnabled: false,
  adaptiveScalesEnabled: true,
  locationTotalsEnabled: true,
  locationLabelsEnabled: true,
  maxTopFlowsDisplayNum: 5000,
};

export const initLilGui = (gui) => {
  gui.add(UI_INITIAL, 'darkMode');
  gui.add(UI_INITIAL, 'colorScheme', [
    '#D3B5FF99',
    '#96d2a4',
    '#6dbc90',
    '#4da284',
    '#36877a',
    '#266b6e',
    '#6E63E5E5',
  ]);
  gui.addColor(UI_INITIAL, 'highlightColor');
  gui.add(UI_INITIAL, 'animationEnabled');
  gui.add(UI_INITIAL, 'adaptiveScalesEnabled');
  gui.add(UI_INITIAL, 'locationTotalsEnabled');
  gui.add(UI_INITIAL, 'locationLabelsEnabled');

  gui
    .add(UI_INITIAL, 'maxTopFlowsDisplayNum')
    .min(0)
    .max(10000)
    .step(10)
    .enable(FlowmapLayer.defaultProps.maxTopFlowsDisplayNum);

  gui.add(UI_INITIAL, 'opacity', 0.0, 1.0);

  const fading = gui.addFolder('Fade');
  const fadeEnabled = fading.add(UI_INITIAL, 'fadeEnabled');
  const fadeOpacityEnabled = fading
    .add(UI_INITIAL, 'fadeOpacityEnabled')
    .enable(FlowmapLayer.defaultProps.fadeEnabled);
  const fadeAmount = fading
    .add(UI_INITIAL, 'fadeAmount')
    .min(0)
    .max(100)
    .enable(FlowmapLayer.defaultProps.fadeEnabled);
  fadeEnabled.onChange((v) => {
    fadeAmount.enable(v);
    fadeOpacityEnabled.enable(v);
  });
  const clustering = gui.addFolder('Clustering');
  const clusteringEnabled = clustering.add(UI_INITIAL, 'clusteringEnabled');
  const clusteringMethod = clustering
    .add(UI_INITIAL, 'clusteringMethod', ['HCA', 'H3'])
    .enable(FlowmapLayer.defaultProps.clusteringEnabled);

  const clusteringAuto = clustering.add(UI_INITIAL, 'clusteringAuto');
  const clusteringLevel = clustering
    .add(UI_INITIAL, 'clusteringLevel')
    .min(0)
    .max(20)
    .step(1)
    .enable(!FlowmapLayer.defaultProps.clusteringAuto);
  clusteringEnabled.onChange((v) => {
    clusteringAuto.enable(v);
    clusteringMethod.enable(v);
    clusteringLevel.enable(v && !clusteringEnabled.object.clusteringAuto);
  });
  clusteringAuto
    .enable(FlowmapLayer.defaultProps.clusteringEnabled)
    .onChange((v) => {
      clusteringLevel.enable(!v);
    });
};
