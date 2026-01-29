import React, { useState } from 'react';
import { ProjectSector } from '../types';
import { Send, FileText, CheckCircle2 } from 'lucide-react';

export default function FinalProject() {
  const [selectedSector, setSelectedSector] = useState<ProjectSector | null>(null);
  const [isGenerated, setIsGenerated] = useState(false);

  const handleGenerate = () => {
    if (selectedSector) {
      setIsGenerated(true);
    }
  };

  const getBriefContent = (sector: ProjectSector) => {
    switch (sector) {
      case ProjectSector.RETAIL:
        return {
          title: "Lancement de la Collection Été 2024",
          context: "Vous êtes responsable marketing d'une marque de mode éthique en ligne. Les ventes ont stagné le trimestre dernier.",
          deliverables: [
            "Générer 3 personas clients détaillés avec ChatGPT.",
            "Créer 5 visuels de produits (lifestyle) avec Midjourney.",
            "Rédiger une séquence de 3 emails de relance panier abandonné."
          ]
        };
      case ProjectSector.BANKING:
        return {
          title: "Campagne App Mobile 'NeoBank'",
          context: "Votre banque lance une nouvelle fonctionnalité d'épargne automatique pour les jeunes actifs.",
          deliverables: [
            "Analyser les sentiments de 50 avis concurrents (simulés) avec l'IA.",
            "Rédiger 10 posts LinkedIn/Twitter viraux.",
            "Créer un script vidéo publicitaire de 30s."
          ]
        };
      default:
        return {
          title: "Stratégie de Contenu B2B",
          context: "Entreprise de services cherchant à générer des leads qualifiés via LinkedIn.",
          deliverables: [
            "Plan éditorial sur 1 mois généré par IA.",
            "Rédaction d'un Livre Blanc (structure + intro).",
            "Automatisation de la qualification des leads."
          ]
        };
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-slate-900">Projet de Fin de Formation</h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Pour valider votre certification, vous devez réaliser un projet concret adapté à votre industrie.
          L'IA sera votre copilote.
        </p>
      </div>

      {!isGenerated ? (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Sélectionnez votre secteur d'activité</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {Object.values(ProjectSector).map((sector) => (
              <button
                key={sector}
                onClick={() => setSelectedSector(sector)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  selectedSector === sector
                    ? 'border-brand-600 bg-brand-50 ring-1 ring-brand-600'
                    : 'border-slate-200 hover:border-brand-300 hover:bg-slate-50'
                }`}
              >
                <span className={`block font-bold ${selectedSector === sector ? 'text-brand-700' : 'text-slate-700'}`}>
                  {sector}
                </span>
              </button>
            ))}
          </div>

          <button
            onClick={handleGenerate}
            disabled={!selectedSector}
            className="w-full py-4 bg-brand-600 text-white rounded-xl font-bold text-lg hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
          >
            <Send className="mr-2" />
            Générer mon Brief
          </button>
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white rounded-2xl shadow-lg border-t-4 border-brand-500 overflow-hidden">
             <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-sm font-bold">
                    {selectedSector}
                  </span>
                  <button onClick={() => setIsGenerated(false)} className="text-sm text-slate-400 hover:text-brand-600">
                    Changer de secteur
                  </button>
                </div>
                
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  {getBriefContent(selectedSector!).title}
                </h2>
                
                <div className="bg-slate-50 p-6 rounded-xl mb-8">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center">
                    <FileText size={18} className="mr-2 text-slate-500" /> 
                    Contexte
                  </h4>
                  <p className="text-slate-700">{getBriefContent(selectedSector!).context}</p>
                </div>

                <h4 className="font-bold text-slate-900 mb-4 text-lg">Livrables attendus :</h4>
                <div className="space-y-4 mb-8">
                  {getBriefContent(selectedSector!).deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 mt-0.5 mr-3">
                        <span className="text-xs font-bold">{idx + 1}</span>
                      </div>
                      <p className="text-slate-700">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h4 className="font-bold text-slate-900 mb-4">Critères d'évaluation</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-600">
                    <li className="flex items-center"><CheckCircle2 size={16} className="text-green-500 mr-2" /> Pertinence des prompts utilisés</li>
                    <li className="flex items-center"><CheckCircle2 size={16} className="text-green-500 mr-2" /> Qualité visuelle/rédactionnelle</li>
                    <li className="flex items-center"><CheckCircle2 size={16} className="text-green-500 mr-2" /> Gain de temps estimé</li>
                    <li className="flex items-center"><CheckCircle2 size={16} className="text-green-500 mr-2" /> Originalité de l'approche</li>
                  </ul>
                </div>
             </div>
             <div className="bg-slate-50 px-8 py-4 border-t border-slate-200 flex justify-end">
               <button className="px-6 py-2 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-white mr-3">
                 Télécharger le PDF
               </button>
               <button className="px-6 py-2 bg-brand-600 rounded-lg text-white font-medium hover:bg-brand-700">
                 Soumettre mon projet
               </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}