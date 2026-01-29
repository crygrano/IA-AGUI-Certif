import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { COURSES } from '../constants';
import { useUser } from '../components/Layout';
import { Play, CheckCircle, FileText, Download, MessageSquare, ChevronLeft, ChevronRight, Lock, AlertCircle, ShoppingCart } from 'lucide-react';

export default function CoursePlayer() {
  const { id } = useParams();
  const { user } = useUser();
  const course = COURSES.find(c => c.id === id);
  
  // Enrollment check
  // Note: Admins and Instructors implicitly have access to content for review
  const isEnrolled = course && (user.enrolledCourses.includes(course.id) || user.role !== 'student');
  const isPaid = course?.type === 'Payant';

  // State for active lesson (defaulting to first module, first lesson)
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'content' | 'resources' | 'notes'>('content');

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <AlertCircle size={48} className="text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-slate-900">Cours introuvable</h2>
        <p className="text-slate-500 mt-2">Le cours que vous recherchez n'existe pas ou a été déplacé.</p>
        <Link to="/catalogue" className="mt-6 px-6 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700">
          Retour au catalogue
        </Link>
      </div>
    );
  }

  // LOGIC: SALES PAGE (If not enrolled)
  if (!isEnrolled) {
    return (
      <div className="max-w-5xl mx-auto space-y-8 pb-12">
        {/* Header Hero */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="h-64 md:h-80 bg-slate-200 relative">
            <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
              <div className="inline-block px-3 py-1 bg-brand-600 text-white text-xs font-bold rounded-full mb-3 w-fit">
                {course.level}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{course.title}</h1>
              <p className="text-slate-200 text-lg max-w-2xl">{course.description}</p>
            </div>
          </div>
          
          <div className="p-8 flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Ce que vous allez apprendre</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                   {course.tags.map(tag => (
                     <div key={tag} className="flex items-center text-slate-700">
                       <CheckCircle size={18} className="text-green-500 mr-2" />
                       {tag}
                     </div>
                   ))}
                   <div className="flex items-center text-slate-700"><CheckCircle size={18} className="text-green-500 mr-2" /> Cas pratiques réels</div>
                   <div className="flex items-center text-slate-700"><CheckCircle size={18} className="text-green-500 mr-2" /> Certification finale</div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Programme de la formation</h3>
                <div className="space-y-3 border rounded-xl overflow-hidden">
                  {course.modules.map((module, idx) => (
                    <div key={idx} className="bg-slate-50 border-b border-slate-200 last:border-0">
                      <div className="p-4 font-bold text-slate-800 flex justify-between items-center">
                        <span>Module {idx + 1}: {module.title}</span>
                        <span className="text-xs text-slate-500 font-normal">{module.lessons.length} leçons</span>
                      </div>
                      <div className="px-4 pb-4 space-y-2">
                        {module.lessons.map((lesson, lIdx) => (
                           <div key={lIdx} className="flex items-center text-sm text-slate-600 pl-4 border-l-2 border-slate-300">
                             <Lock size={12} className="mr-2 text-slate-400" />
                             {lesson.title}
                           </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-full md:w-80 bg-slate-50 p-6 rounded-xl border border-slate-200 sticky top-8">
               <div className="text-3xl font-bold text-slate-900 mb-2">{course.price} F</div>
               <div className="text-sm text-slate-500 mb-6">Accès illimité à vie</div>
               
               <button 
                 onClick={() => alert("Simulation: Redirection vers la page de paiement...")}
                 className="w-full py-3 bg-brand-600 text-white rounded-lg font-bold hover:bg-brand-700 transition-colors flex items-center justify-center mb-4"
               >
                 <ShoppingCart size={20} className="mr-2" />
                 Acheter la formation
               </button>
               
               <div className="space-y-3 text-sm text-slate-600">
                 <div className="flex items-center"><Play size={16} className="mr-3 text-slate-400" /> {course.duration} de vidéo</div>
                 <div className="flex items-center"><Download size={16} className="mr-3 text-slate-400" /> Ressources téléchargeables</div>
                 <div className="flex items-center"><CheckCircle size={16} className="mr-3 text-slate-400" /> Certificat de fin de cours</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LOGIC: COURSE PLAYER (If enrolled)

  const activeModule = course.modules[activeModuleIndex];
  const activeLesson = activeModule?.lessons[activeLessonIndex];

  // Navigation handlers
  const hasNextLesson = () => {
    if (!activeModule) return false;
    // If not last lesson in module OR not last module
    return activeLessonIndex < activeModule.lessons.length - 1 || activeModuleIndex < course.modules.length - 1;
  };

  const hasPrevLesson = () => {
    return activeLessonIndex > 0 || activeModuleIndex > 0;
  };

  const handleNext = () => {
    if (activeLessonIndex < activeModule.lessons.length - 1) {
      setActiveLessonIndex(activeLessonIndex + 1);
    } else if (activeModuleIndex < course.modules.length - 1) {
      setActiveModuleIndex(activeModuleIndex + 1);
      setActiveLessonIndex(0);
    }
  };

  const handlePrev = () => {
    if (activeLessonIndex > 0) {
      setActiveLessonIndex(activeLessonIndex - 1);
    } else if (activeModuleIndex > 0) {
      const prevModuleIndex = activeModuleIndex - 1;
      setActiveModuleIndex(prevModuleIndex);
      setActiveLessonIndex(course.modules[prevModuleIndex].lessons.length - 1);
    }
  };

  if (!activeLesson) {
     return (
       <div className="flex flex-col items-center justify-center h-full p-12 text-center">
         <h3 className="text-xl font-bold text-slate-700">Contenu en cours de chargement...</h3>
         <p className="text-slate-500">Si ce message persiste, le cours ne contient aucune leçon pour le moment.</p>
       </div>
     );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-64px-32px)] lg:-m-8 lg:h-[calc(100vh-64px)]">
      <div className="flex flex-col lg:flex-row h-full">
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-y-auto bg-white relative">
          
          {/* Video Player Placeholder */}
          <div className="bg-black aspect-video w-full flex items-center justify-center relative group shrink-0">
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-10">
               <div className="w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center pl-1 shadow-lg hover:scale-105 transition-transform">
                 <Play size={32} className="text-white" fill="white" />
               </div>
             </div>
             <img src={`https://picsum.photos/seed/${activeLesson.id}/1200/675`} className="w-full h-full object-cover opacity-60" alt="Video thumbnail" />
             <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
               <h2 className="text-white text-lg font-bold">{activeLesson.title}</h2>
             </div>
          </div>

          {/* Navigation Bar */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-slate-200 bg-slate-50">
             <button 
               onClick={handlePrev}
               disabled={!hasPrevLesson()}
               className="flex items-center text-sm font-medium text-slate-600 hover:text-brand-600 disabled:opacity-30 disabled:cursor-not-allowed"
             >
               <ChevronLeft size={18} className="mr-1" /> Précédent
             </button>
             <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider hidden sm:block">
               {activeModule.title} - Leçon {activeLessonIndex + 1}/{activeModule.lessons.length}
             </span>
             <button 
               onClick={handleNext}
               disabled={!hasNextLesson()}
               className="flex items-center text-sm font-medium text-slate-600 hover:text-brand-600 disabled:opacity-30 disabled:cursor-not-allowed"
             >
               Suivant <ChevronRight size={18} className="ml-1" />
             </button>
          </div>

          {/* Content Tabs */}
          <div className="border-b border-slate-200 px-6 mt-2">
            <div className="flex space-x-8">
              <button 
                onClick={() => setActiveTab('content')}
                className={`py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'content' ? 'border-brand-600 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
              >
                <div className="flex items-center space-x-2">
                  <FileText size={18} />
                  <span>Transcription & Résumé</span>
                </div>
              </button>
              <button 
                onClick={() => setActiveTab('resources')}
                className={`py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'resources' ? 'border-brand-600 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
              >
                <div className="flex items-center space-x-2">
                  <Download size={18} />
                  <span>Ressources ({activeLesson.resources.length})</span>
                </div>
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-8 max-w-4xl pb-20">
            {activeTab === 'content' && (
              <div className="prose prose-slate prose-blue max-w-none">
                <div dangerouslySetInnerHTML={{ __html: activeLesson.content || '<p>Aucun contenu textuel pour cette leçon.</p>' }} />
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-slate-900 mb-4">Fichiers à télécharger</h3>
                {activeLesson.resources.map((res, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-brand-300 transition-colors bg-slate-50">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-white rounded shadow-sm">
                        <FileText className="text-red-500" size={20} />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{res.name}</p>
                        <p className="text-xs text-slate-500 uppercase">{res.type}</p>
                      </div>
                    </div>
                    <button className="p-2 text-brand-600 hover:bg-brand-50 rounded-lg">
                      <Download size={20} />
                    </button>
                  </div>
                ))}
                {activeLesson.resources.length === 0 && (
                  <div className="text-center py-8 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                    <p className="text-slate-500 italic">Aucune ressource pour cette leçon.</p>
                  </div>
                )}
                
                <div className="mt-8 p-6 bg-brand-50 rounded-xl border border-brand-100">
                  <h4 className="font-bold text-brand-900 mb-2">Exercice Pratique</h4>
                  <p className="text-brand-800 text-sm mb-4">
                    Mettez en pratique ce que vous venez d'apprendre. Téléchargez le template ci-dessus et suivez les instructions de la vidéo.
                  </p>
                  <button className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700">
                    Soumettre mon exercice
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar / Playlist */}
        <div className="w-full lg:w-96 bg-slate-50 border-l border-slate-200 overflow-y-auto h-full shrink-0">
           <div className="p-6 border-b border-slate-200 bg-white sticky top-0 z-10">
             <h3 className="font-bold text-slate-900 line-clamp-1" title={course.title}>{course.title}</h3>
             <div className="flex items-center justify-between mt-2">
                <div className="text-xs text-slate-500">Progression globale</div>
                <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className="bg-green-500 w-[15%] h-full"></div>
                </div>
             </div>
           </div>

           <div className="p-4 space-y-4">
             {course.modules.map((module, mIdx) => (
               <div key={module.id}>
                 <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2 flex items-center justify-between">
                   <span>Module {mIdx + 1}</span>
                   <span className="text-[10px] bg-slate-200 px-1.5 py-0.5 rounded">{module.lessons.length} vidéos</span>
                 </h4>
                 <div className="space-y-1">
                   {module.lessons.map((lesson, lIdx) => {
                     const isActive = activeModuleIndex === mIdx && activeLessonIndex === lIdx;
                     return (
                       <button
                         key={lesson.id}
                         onClick={() => {
                           setActiveModuleIndex(mIdx);
                           setActiveLessonIndex(lIdx);
                         }}
                         className={`w-full flex items-start p-3 rounded-lg text-left transition-colors ${
                           isActive 
                             ? 'bg-white shadow-sm ring-1 ring-brand-200' 
                             : 'hover:bg-slate-100'
                         }`}
                       >
                         <div className="mt-0.5 mr-3 shrink-0">
                           {isActive ? (
                             <Play size={16} className="text-brand-600 fill-brand-600" />
                           ) : lesson.isCompleted ? (
                             <CheckCircle size={16} className="text-green-500" />
                           ) : (
                             <div className="w-4 h-4 rounded-full border-2 border-slate-300"></div>
                           )}
                         </div>
                         <div className="min-w-0">
                           <p className={`text-sm font-medium truncate ${isActive ? 'text-brand-700' : 'text-slate-700'}`}>
                             {lesson.title}
                           </p>
                           <p className="text-xs text-slate-400 mt-1">{lesson.duration}</p>
                         </div>
                       </button>
                     );
                   })}
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}