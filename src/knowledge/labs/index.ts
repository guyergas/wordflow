// Interactive exercises for knowledge lessons, by the name in a lesson's `lab`. Each is a small React component
// with no props that keeps its own state; it is shown under the lesson's text, before the questions.
// Computer science labs are written one at a time with their lesson (see docs/cs-course.md).
import type { ComponentType } from 'react';
import { Cipher } from './cipher';
import { DataPlan } from './data-plan';
import { GuessNumber } from './guess-number';
import { Hanoi } from './hanoi';
import { MazeLab } from './maze';
import { MergeLab } from './merge';
import { SortCards } from './sort-cards';
import { StackQueue } from './stack-queue';

export const LABS: Record<string, ComponentType> = { 'data-plan': DataPlan, 'stack-queue': StackQueue, 'guess-number': GuessNumber, 'sort-cards': SortCards, merge: MergeLab, hanoi: Hanoi, maze: MazeLab, cipher: Cipher };
